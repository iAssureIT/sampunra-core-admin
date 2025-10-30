"use client" ;
import React, { useState } from 'react';
import BulkUpload from "@/widgets/BulkUpload/BulkUpload.js";
import axios from 'axios';
import swal from 'sweetalert';
import { useEffect } from 'react';

const Page = () => {
  
        const [tableData,setTableData]=useState([]);
        const [shown,setShown]=useState(true);
        const [fileDetailUrl,setFileDetailUrl]=useState("/api/product/get/filedetails/");
        const [goodRecordsTable,setGoodRecordsTable]=useState([]);
        const [failedRecordsTable,setFailedRecordsTable]=useState([]);
        const [goodRecordsHeading,setGoodRecordsHeading] =useState({
          "productName"        : "Product Name",
          "type"              : "Type",
          "product_id"        : "Product Id",
          "category"          : "Category",
          "subCategory"       : "Sub Category",
          "desc"              : "Description",
          "sellPrice"         : "Sell Price",
          "purchasePrice"     : "Purchase Price",
          "discountPercent"   : "Discount Percent",
          "discountedPrice"   : "Discounted Price",
          "stock"             : "Stock",
          "minStock"          : "Min Stock",
          "mfgDate"           : "Mfg Date",
          "expDate"           : "Expiry Date",
          "image"             : "Imate",
          "alertQty"          : "Alert Qty",
      });

          const [failedtableHeading,setFailedtableHeading] =useState({
            "productName"        : "Product Name",
            "type"              : "Type",
            "product_id"        : "Product Id",
            "category"          : "Category",
            "subCategory"       : "Sub Category",
            "desc"              : "Description",
            "sellPrice"         : "Sell Price",
            "purchasePrice"     : "Purchase Price",
            "discountPercent"   : "Discount Percent",
            "discountedPrice"   : "Discounted Price",
            "stock"             : "Stock",
            "minStock"          : "Min Stock",
            "mfgDate"           : "Mfg Date",
            "expDate"           : "Expiry Date",
            "image"             : "Imate",
            "alertQty"          : "Alert Qty",
            "failedRemark"           : "Failed Data Remark"
        });
          const [tableHeading,setTableHeading] =useState({
                "productName"        : "Product Name",
                "type"              : "Type",
                "product_id"                : "Product Id",
                "category"          : "Category",
                "subCategory"       : "Sub Category",
                "desc"              : "Description",
                "sellPrice"         : "Sell Price",
                "purchasePrice"     : "Purchase Price",
                "discountPercent"   : "Discount Percent",
                "discountedPrice"   : "Discounted Price",
                "stock"             : "Stock",
                "minStock"          : "Min Stock",
                "mfgDate"           : "Mfg Date",
                "expDate"           : "Expiry Date",
                "image"             : "Imate",
                "alertQty"          : "Alert Qty",
              "actions"          : 'Action',
            });
          const [downloadtableHeading,setDownloadtableHeading] =useState({
                "productName"        : "Product Name",
                "type"              : "Type",
                "product_id"                : "Product Id",
                "category"          : "Category",
                "subCategory"       : "Sub Category",
                "desc"              : "Description",
                "sellPrice"         : "Sell Price",
                "purchasePrice"     : "Purchase Price",
                "discountPercent"   : "Discount Percent",
                "discountedPrice"   : "Discounted Price",
                "stock"             : "Stock",
                "minStock"          : "Min Stock",
                "mfgDate"           : "Mfg Date",
                "expDate"           : "Expiry Date",
                "image"             : "Imate",
                "alertQty"          : "Alert Qty"
            });
            const [tableObjects,setTableObjects]=useState({
                deleteMethod        : 'delete',
                apiLink             : '/api/states',
                downloadApply       : true,
                paginationApply     : false,
                searchApply         : false,
              });
            // "editId"              : props.match.params ? props.match.params.stateID : '',
    const [fileDetails,setFileDetails]=useState();
    const [goodDataCount,setGoodDataCount]= useState(0);
    const [failedRecordsCount,setFailedRecordsCount]=useState(0);

    // useEffect(()=>{
    //   console.log("useEffect",useEffect);
    //   getData();
    // },[])


   const  uploadedData=(data)=>{
       getData();
    }
    

 const getData=()=>{
        axios
        .get("/api/product/get-products-list")
        .then((response)=> {
          var tableData = response.data.productsData.map((a, i)=>{
            return {
                "productName"       : a.profile.productName,
                "type"              : a.profile.type,
                "product_id"        : a._id,
                "category"          : a.profile.category,
                "subCategory"       : a.profile.subCategory,
                "desc"              : a.profile.desc,
                "sellPrice"         : a.profile.sellPrice,
                "purchasePrice"     : a.profile.purchasePrice,
                "discountPercent"   : a.profile.discountPercent,
                "discountedPrice"   : a.profile.discountedPrice,
                "stock"             : a.profile.stock,
                "minStock"          : a.profile.minStock,
                "mfgDate"           : a.profile.mfgDate,
                "expDate"           : a.profile.expDate,
                "image"             : a.profile.image,
                "alertQty"          : a.profile.alertQty
            }
          })
          setGoodRecordsTable(tableData);
        //   this.setState({
        //     tableData : tableData,
        //     downloadData : tableData, 
        //   });
        })
        .catch((error)=> {
          if(error.message === "Request failed with status code 401"){
            var userDetails =  localStorage.removeItem("userDetails");
            localStorage.clear();
            swal({  
                title : "Your Session is expired.",                
                text: "You need to login again. Click OK to go to Login Page",
                // confirmButtonColor: "#f00",
                // icon:"error"
              })
            .then(okay => {
              if (okay) {
                window.location.href = "/login";
              }
            });
          }     
        })
      }

     const getFileDetails=(fileName)=>{
      console.log("fileDetailUrl",fileDetailUrl);
      console.log("fileName",fileName);
        axios
        .get(fileDetailUrl+fileName)
        .then((response)=> {
          console.log('response====>123',response);
          if (response) {
            setFileDetails(response.data);
            setGoodDataCount(response.data.goodrecords.length);
            setFailedRecordsCount(response.data.totalRecords);
            console.log('Inside response')
            var tableData = response.data.goodrecords.map((a, i)=>{
              return{
                "productName"       : a.profile?.productName,
                "type"              : a.profile?.type,
                "product_id"        : a.profile?.product_id,
                "category"          : a.profile?.category,
                "subCategory"       : a.profile?.subCategory,
                "desc"              : a.profile?.desc,
                "sellPrice"         : a.profile?.sellPrice,
                "purchasePrice"     : a.profile?.purchasePrice,
                "discountPercent"   : a.profile?.discountPercent,
                "discountedPrice"   : a.profile?.discountedPrice,
                "stock"             : a.profile?.stock,
                "minStock"          : a.profile?.minStock,
                "mfgDate"           : a.profile?.mfgDate,
                "expDate"           : a.profile?.expDate,
                "image"             : a.profile?.image,
                "alertQty"          : a.profile?.alertQty
              }
            })
            console.log("tableData",tableData);
            var failedRecordsTable = response.data.failedRecords.map((a, i)=>{
            return{
                "productName"       : a[0]?.productName,
                "type"              : a[0]?.type? a?.type:'',
                "product_id"        : a[0]?.product_id,
                "category"          : a[0]?.category,
                "subCategory"       : a[0]?.subCategory,
                "desc"              : a[0]?.desc,
                "sellPrice"         : a[0]?.sellPrice,
                "purchasePrice"     : a[0]?.purchasePrice,
                "discountPercent"   : a[0]?.discountPercent,
                "discountedPrice"   : a[0]?.discountedPrice,
                "stock"             : a[0]?.stock,
                "minStock"          : a[0]?.minStock,
                "mfgDate"           : a[0]?.mfgDate,
                "expDate"           : a[0]?.expDate,
                "image"             : a[0]?.image,
                "alertQty"          : a[0]?.alertQty,
                "failedRemark"     : a[0]?.failedRemark 
              }
            })
            setFailedRecordsTable(failedRecordsTable);
            setGoodRecordsTable(tableData)
          }
        })
        .catch((error)=> { 
          console.log("error",error);
          if(error.message === "Request failed with status code 401"){
            var userDetails =  localStorage.removeItem("userDetails");
            localStorage.clear();
            swal({  
                title : "Your Session is expired.",                
                text: "You need to login again. Click OK to go to Login Page",
                // confirmButtonColor: "#f00",
                // icon:"error"
              })
            .then(okay => {
              if (okay) {
                window.location.href = "/login";
              }
            });
          }
        }) 
      } 
      

    return (
      <>
      <div className="">
        {/* <BulkUpload
             url ={process.env.NEXT_PUBLIC_BASE_URL+'/api/product/bulkUpload'}
             data ={[]}
            //  uploadedData ={uploadedData}
             getData={getData}
             getFileDetails={getFileDetails}
             fileDetails ={fileDetails}
             tableObjects={tableObjects}
             goodRecordsHeading ={goodRecordsHeading}
             failedtableHeading ={failedtableHeading}
             failedRecordsTable ={failedRecordsTable}
             failedRecordsCount ={failedRecordsCount}
             goodRecordsTable ={goodRecordsTable}
             goodDataCount ={goodDataCount}
        />  */}
        BulkUpload
      </div>
      </>
    );
  };
  
  export default Page;
