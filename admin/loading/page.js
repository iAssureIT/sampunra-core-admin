"use client"

import { useEffect, useState }  from 'react';
import { useRouter }            from "next/navigation";
import { usePathname }          from "next/navigation";
import ls                       from "localstorage-slim";
import { sidebarData }          from "@/utils/sidebarData.js"

const Loading = () => {
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();
    const router = useRouter();
    const [userDetails] = useState(ls.get('userDetails', { decrypt: true }));

    // Function to consolidate permissions across multiple roles
    const consolidatePermissions1 = (rolePermissions) => {
        const consolidated = {};
        rolePermissions.forEach(role => {
            role.permissions.forEach(permission => {
                if (!consolidated[permission.moduleName]) {
                    consolidated[permission.moduleName] = { ...permission };
                } else {
                    // Merge permissions, favoring the most permissive (true)
                    Object.keys(permission).forEach(key => {
                        if (key !== "moduleName" && key !== "_id") {
                            consolidated[permission.moduleName][key] = consolidated[permission.moduleName][key] || permission[key];
                        }
                    });
                }
            });
        });
        return consolidated;
    };

    const getSidebarDataByPath1 = (path) => {
        // Remove query parameters and dynamic segments (e.g., anything after the last '/')
        const normalizedPath = path?.replace(/\/\[\w+\]$/, '').replace(/\/$/, '');

        // First, try to match the exact path
        for (const item of sidebarData) {
            
            if (item.link === path || item.link === normalizedPath) {
                return { module: item.title, subModule: null };
            }
            if (item.submenu) {
                for (const subItem of item.submenuItems) {
                    
                    if (subItem.link === path || subItem.link === normalizedPath) {
                        return { module: item.title, subModule: subItem.subModule };
                    }
                }
            }
        }

        // If no match, try matching dynamic URLs by comparing the base paths
        for (const item of sidebarData) {
            if (path.startsWith(item.link)) {
                return { module: item.title, subModule: null };
            }
            if (item.submenu) {
                for (const subItem of item.submenuItems) {
                    if (path.startsWith(subItem.link)) {
                        return { module: item.title, subModule: subItem.subModule };
                    }
                }
            }
        }

        return null; // Return null if the path doesn't match any defined links
    };

    const validatePermission1 = (path, userPermissions) => {
        // Normalize the path by stripping out the dynamic part (e.g., /[id])
        const normalizedPath = path?.replace(/\/\[\w+\]$/, '').replace(/\/[^/]+$/, '').replace(/\/$/, '');
        var routeInfo = getSidebarDataByPath(path);

        if (!routeInfo) {
            routeInfo = getSidebarDataByPath(normalizedPath);
        } else {
            return true
        }
        
        if (!routeInfo) return false; // Route not found in sidebar data

        const { module, subModule } = routeInfo;
        const modulePermissions = userPermissions[module];

        if (!modulePermissions) return false; // No permissions for this module

        // Check if the user has permission for the subModule (like edit, view) or module-level access
        if (subModule) {
            return modulePermissions[subModule] || modulePermissions.all; // Check submodule permission
        } else {
            return modulePermissions.view || modulePermissions.edit || modulePermissions.all; // Check module-level permission for view or edit
        }
    };
        
    // Function to consolidate permissions across multiple roles
    const consolidatePermissions = (rolePermissions) => {
      const consolidated = {};
      rolePermissions.forEach(role => {
        role.permissions.forEach(permission => {
          if (!consolidated[permission.moduleName]) {
            consolidated[permission.moduleName] = { ...permission };
          } else {
            // Merge permissions, favoring the most permissive (true)
            Object.keys(permission).forEach(key => {
              if (key !== "moduleName" && key !== "_id") {
                consolidated[permission.moduleName][key] = consolidated[permission.moduleName][key] || permission[key];
              }
            });
          }
        });
      });
      return consolidated;
    };

    const getSidebarDataByPath = (path, userPermissions) => {
      // Remove query parameters and normalize path
      const normalizedPath = path?.replace(/\/\[\w+\]$/, '').replace(/\/$/, '');

      // Helper function to determine if a URL includes a dynamic segment (ID)
      const hasDynamicId = (url) => /\/[a-fA-F0-9]{24}$/.test(url); // Adjust regex based on ID format

      for (const item of sidebarData) {
        if (item.link === path || item.link === normalizedPath) {
          return { module: item.title, subModule: null };
        }
        if (item.submenu) {
          for (const subItem of item.submenuItems) {
            // Check exact path matches
            if (subItem.link === path || subItem.link === normalizedPath) {
              console.log("item.title", item.title, "subItem.subModule", subItem.subModule)
              return { module: item.title, subModule: subItem.subModule };
            }

            // Check permissions based on dynamic segments
            if (path.startsWith(subItem.link)) {
              const action = hasDynamicId(path) ? "edit" : "create"; // Assuming ID indicates "edit"

              if (userPermissions?.includes(action)) {
                return { module: item.title, subModule: subItem.subModule };
              }
            }
          }
        }
      }

      // If no exact match, try matching the base paths for dynamic URLs
      for (const item of sidebarData) {
        if (path.startsWith(item.link)) {
          return { module: item.title, subModule: null };
        }
        if (item.submenu) {
          for (const subItem of item.submenuItems) {
            if (path.startsWith(subItem.link)) {
              const action = hasDynamicId(path) ? "edit" : "create";

              if (userPermissions.includes(action)) {
                return { module: item.title, subModule: subItem.subModule };
              }
            }
          }
        }
      }

      return null; // Return null if no match or access
    };
    const validatePermission = (path, userPermissions) => {
      console.log("validatePermission  userPermissions => 1", path)
      if (userPermissions) {
        // Normalize the path by stripping out the dynamic part (e.g., an ID segment)
        const normalizedPath = path?.replace(/\/\[\w+\]$/, '').replace(/\/[^/]+$/, '').replace(/\/$/, '');
        const hasDynamicId = /\/[a-fA-F0-9]{24}$/.test(path); // Adjust regex based on ID format
        console.log("hasDynamicId", hasDynamicId, "normalizedPath", normalizedPath)
        let routeInfo;

        if (hasDynamicId) {
          routeInfo = getSidebarDataByPath(normalizedPath);
          console.log("here routeInfo 1", routeInfo)
        } else {
          routeInfo = getSidebarDataByPath(path);
          console.log("here routeInfo 2 ", routeInfo)
        }
        // Get route info based on the path
        if (!routeInfo) {
          return false; // Route not found in sidebar data
        }
        // return true;
        console.log("here routeInfo", routeInfo)

        const { module, subModule } = routeInfo;
        const modulePermissions = userPermissions[module];
        console.log("module", module, "subModule", subModule)
        console.log("modulePermissions", modulePermissions)
        const action = hasDynamicId ? 'edit' : subModule;

        // Check if path includes a dynamic segment (ID) to determine the action


        if (!modulePermissions) return false; // No permissions for this module
        // Check if the user has permission for the specific action on the subModule or module
        if (subModule) {
          console.log("modulePermissions[subModule] === action ->1 ", modulePermissions[subModule], action, subModule === action)
          if (subModule === action) {
            console.log("modulePermissions[subModule]", modulePermissions[subModule])
            return modulePermissions[subModule] || modulePermissions.all; // Check submodule permission
          } else {
            return modulePermissions[subModule] || modulePermissions.all; // Check submodule permission
          }

        } else {
          console.log("modulePermissions[action] =>2", modulePermissions[action])
          // Check module-level permission based on the detected action
          return modulePermissions[action] || modulePermissions.all; // Check for 'create' or 'edit' action or full access
        }
      } else {
        console.log("userPermissions not found in validatePermission", userPermissions)

      }
    };
      useEffect(() => {
        if (!router.isReady) return;

        if (userDetails) {
    
          // Check if accessAuthData exists in userDetails
          if (userDetails?.accessAuthData) {
            // Consolidate permissions logic
            const rolePermissions = userDetails.accessAuthData;
            const userPermissions = consolidatePermissions(rolePermissions);
    
            // Default redirect is /admin/dashboard after successful login
            const defaultRedirectPath = '/admin/dashboard';
            
            // Validate access to the current path, otherwise redirect to dashboard or 404
            const hasAccess = validatePermission(router.pathname, userPermissions);
            
    
            if (hasAccess) {
            

              router.replace(router.pathname === '/admin/loading' ? defaultRedirectPath : router.pathname);
            } else {
              router.replace('/admin/404');
            }
          } else {
            // If no accessAuthData, redirect to 404
            router.replace('/admin/404');
          }
        } else {
          // If no userDetails in localStorage, redirect to login or 404
          router.replace('/admin/404');
        }
        setLoading(false);
    }, [router.isReady, router]);

      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <div style={{ textAlign: 'center' }}>
            <div className="spinner" style={{ 
              border: '8px solid rgba(0, 0, 0, 0.1)', 
              borderTop: '8px solid #3498db', 
              borderRadius: '50%', 
              width: '60px', 
              height: '60px', 
              animation: 'spin 1s linear infinite' 
            }}></div>
            <h2>Loading...</h2>
            <style jsx>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        </div>
      );
    };
    
    export default Loading;
    