import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from "react-hook-form"

function RTE({ name, control, label, defaultValue = "", ...props }) {



    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (
                    <Editor
                        initialValue={defaultValue}
                        init={
                            {
                                branding: false,
                                height: 500,
                                menubar: false,
                                plugins: [
                                    "advlist",
                                    "autolink",
                                    "lists",
                                    "link",
                                    "charmap",
                                    "print",
                                    "preview",
                                    "anchor",
                                    "autoresize",
                                    "codesample",
                                    "emoticons",
                                    "searchreplace",
                                    "visualblocks",
                                    "code",
                                    "fullscreen",
                                    "insertdatetime",
                                    "media",
                                    "table",
                                    "paste",
                                    "code",
                                    "help",
                                    "wordcount",
                                    "hr",
                                    "image",
                                    "imagetools",
                                    "spellchecker",
                                    "quickbars",
                                    "toc",
                                    "visualchars"
                                ],
                                imagetools_toolbar: "rotateleft rotateright | flipv fliph | editimage imageoptions",
                                toolbar: "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
                                content_style: "body {font-family:Helvetica, Arial, sans-serif; font-size:14px}"
                            }
                        }
                        onEditorChange={onChange}
                    />
                )}
            />
        </div>
    )
}

export default RTE