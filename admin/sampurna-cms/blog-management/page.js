"use client";
import React, { useState, useEffect, useRef } from "react";
import AWS from "aws-sdk";

let CKEditor;
let ClassicEditor;

const loadCKEditor = async () => {
    const { CKEditor: CKEditorModule } = await import("@ckeditor/ckeditor5-react");
    const { default: ClassicEditorModule } = await import("@ckeditor/ckeditor5-build-classic");
    CKEditor = CKEditorModule;
    ClassicEditor = ClassicEditorModule;
};

export default function CreateBlog({ props }) {
    const editorRef = useRef();
    const [editorLoaded, setEditorLoaded] = useState(false);
    const blogContent = ""; // Replace with actual blog content state
    const handleContentChange = (content) => {
        // Function to handle content change
        console.log(content);
    };

    useEffect(() => {
        let isMounted = true;
        loadCKEditor().then(() => {
            if (isMounted) {
                editorRef.current = {
                    CKEditor,
                    ClassicEditor,
                };
                setEditorLoaded(true);
            }
        });
        return () => {
            isMounted = false; // Prevents any state updates if the component is unmounted
        };
    }, []);

    // Custom upload adapter for handling image uploads to S3
    class CustomUploadAdapter {
        constructor(loader) {
            this.loader = loader;
        }

        upload() {
            return this.loader.file.then((file) => {
                const s3 = new AWS.S3({
                    accessKeyId: process.env.NEXT_PUBLIC_ACCESS_KEY,
                    secretAccessKey: process.env.NEXT_PUBLIC_SECRET_KEY,
                    region: process.env.NEXT_PUBLIC_REGION,
                });

                const params = {
                    Bucket: process.env.NEXT_PUBLIC_BUCKET_NAME,
                    Key: `uploads/${file.name}`, // you can add a unique identifier to the key if needed
                    Body: file,
                    ACL: "public-read",
                    ContentType: file.type,
                };

                return new Promise((resolve, reject) => {
                    s3.upload(params, (err, data) => {
                        if (err) {
                            reject(err);
                        } else {
                            resolve({
                                default: data.Location, // Return the S3 URL of the uploaded image
                            });
                        }
                    });
                });
            });
        }

        abort() {
            // Handle abort functionality if needed
        }
    }

    function CustomUploadAdapterPlugin(editor) {
        editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
            return new CustomUploadAdapter(loader);
        };
    }

    const editorConfig = {
        toolbar: [
            "heading",
            "|",
            "bold",
            "italic",
            "link",
            "imageUpload",
            "|",
            "bulletedList",
            "numberedList",
            "|",
            "blockQuote",
            "insertTable",
        ],
        extraPlugins: [CustomUploadAdapterPlugin], // Add custom upload adapter plugin
    };

    return (
        <div>
            {editorLoaded ? (
                <editorRef.current.CKEditor
                    editor={editorRef.current.ClassicEditor}
                    config={editorConfig}
                    data={blogContent}
                    onReady={(editor) => {
                        console.log("Editor is ready to use!", editor);
                    }}
                    onChange={(event, editor) => {
                        handleContentChange(editor.getData());
                    }}
                />
            ) : (
                <div>Editor loading...</div>
            )}
        </div>
    );
}
