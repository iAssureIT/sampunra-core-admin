# folders path in DGXALPHA:
To use this component in your project, follow these files:

app/user/layout.js
app/globals.css
components/common/frameworkLayout/header/Navbar.js
components/common/frameworkLayout/sideder/Sidebar.js
components/common/frameworkLayout/logo/Logo.js

# Root Layout Component

The `layout` component is a layout wrapper designed for use in React applications. It provides a sidebar navigation, header navigation (navbar), and customizable configuration options.

## Installation

To use this component in your project, follow these steps:

1. Install necessary dependencies if not already installed:

  ``` npm install axios react-icons sweetalert2 ```

2. Ensure you have set up `NEXT_PUBLIC_BASE_URL` environment variable in your `.env` file or through your environment configuration.


### Implementing the Component
## Props

The `layout` component accepts the following props:
- **`navbarData`**:
  - Type: Array of Objects
  - Description: Contains configuration data for the navigation bar (navbar). Each object typically includes:
    - `title`: Title or icon representing a specific action or functionality.

- **`sidebarData`**:
  - Type: Array of Objects
  - Description: Defines the structure and content of the sidebar. Each object includes:
    - `title`: Title of the menu item.
    - `link`: URL link associated with the menu item.
    - `icon`: Icon component displayed alongside the menu item.
    - `submenu`: Boolean indicating if the menu item has a submenu.
    - `submenuItems`: Array of submenu items containing similar properties (`title`, `link`, `icon`).

- **`profileMenus`**:
  - Type: Array of Objects
  - Description: Represents the user profile menus displayed in the layout. Each object typically includes:
    - `title`: Title or icon representing a specific user profile action.
    - `link`: URL link associated with the profile menu item.

- **`handleSidebarItemClick`**:
  - Type: Function
  - Description: Callback function invoked when a sidebar menu item is clicked. It typically takes parameters like `link` or `index` to determine the action triggered by the click.

- **`open`**:
  - Type: Boolean
  - Description: State variable indicating whether the sidebar is currently open (`true`) or closed (`false`). This prop controls the visibility and behavior of the sidebar component.

- **`children`**: JSX elements to be rendered within the layout.

## Dependencies

- `axios`: HTTP client for making API requests.
- `next/image`: Next.js component for optimizing image loading.
- `react-icons`: Icon library for React applications.
- `sweetalert2`: Popup messages and modals for better user interaction.


## Customization

### Sidebar Data

Modify the `sidebarData` prop in `layout.js` to customize the sidebar navigation items. You can add new sections or modify existing ones based on your application's requirements.

## Sidebar Data Configuration

`sidebarData` array used for configuring the sidebar navigation in a React application. The `sidebarData` array defines the structure and content of the sidebar menu items, including icons, titles, links, and submenus.

The `sidebarData` array includes main menu items, some of which have submenus `(submenu: true)`. These submenus contain additional nested navigation options related to specific categories or functionalities.

### Usage

The `sidebarData` array is typically used in conjunction with a sidebar component to dynamically generate navigation menus based on the array's structure. Each menu item (`title`, `icon`, `link`) can be mapped to create sidebar elements that facilitate navigation within the application.


## Navbar Data

Adjust the `navbarData` prop in `layout.js` to customize the navbar items and user profile menu.

# Logo component 

The `Logo` component is designed to render a logo image based on the sidebar state (`open or closed`). It dynamically switches between a full-size logo and a smaller logo for responsive display.

### Import the Component

```javascript
import Sidebar from "path/to/Sidebar";
import Navbar from "path/to/Navbar";
import Logo from "path/to/Logo";
```

### Importing Images

In React, you can import images directly into your components using ES6 `import` statements. This approach allows you to seamlessly integrate images from your project's directory structure into your components.

### Example Code

Consider the following example where we import and use three different images in a React component:

```javascript
import profileimg from "../../public/images/generic/userimage.jpg";
import logoimgfull from "../../public/images/generic/iAssureIT_Logo.png";
import logoimgsm from "../../public/images/generic/small-logo.png";
```

### Explanation

- **`profileimg`**: Represents the user profile image imported from `"path/to/progilrimg"`.
- **`logoimgfull`**: Represents the full logo image imported from `"path/to/logoimgfull"`.
- **`logoimgsm`**: Represents the small logo image imported from `"path/to/logoimgsm"`.


```css
.h-screen-minus-52px {
  height: calc(100vh - 52px);
}

.userprofile::before {
  content: "";
  border-top: 0px solid transparent;
  border-right: 9px solid transparent;
  border-bottom: 7px solid #3b82f6;
  border-left: 9px solid transparent;
  position: absolute;
  left: 250px;
  margin-top: -6px;
}

@media (max-width: 767px) {
  .h-screen-minus-52px {
    height: calc(100vh - 104px);
  }
  .userprofile::before {
    left: 200px;
  }
}
```

### Explanation of CSS Adjustments

- `.h-screen-minus-52px`: Adjusts the height of elements to fill the screen excluding a fixed 52px top navigation bar.
- Media query (`@media (max-width: 767px)`): Adjusts styles for smaller screens to maintain responsiveness.
- `.userprofile::before`: Adds a triangular shape to indicate user profile dropdown position.