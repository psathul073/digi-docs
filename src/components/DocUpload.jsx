import { Upload, X } from 'lucide-react'
import React, { useState } from 'react'
import useCreateDocument from '../hooks/useCreateDocument';
import { useEffect, useRef } from 'react';
import { useUpdateDocuments } from '../hooks/useUpdateDocument';

const DocUpload = ({ setShowDocUpload, uploadBtnRef, documentId }) => {

    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [docName, setDocName] = useState("");
    const [msg, setMsg] = useState("");
    const { mutate: upload } = useCreateDocument();
    const { mutate: update } = useUpdateDocuments();
    const uploadModelRef = useRef(null);


    const uploadDocFiles = async () => {

        if (files.length && files.length === 2 && docName) {

            setLoading(true);
            const allowedTypes = ['image/png', 'image/webp', 'image/jpeg'];
            const invalidFiles = [...files].filter(f => !allowedTypes.includes(f.type));

            if (invalidFiles.length > 0) {

                setMsg("Invalid file type!");
                setFiles([]);
                setLoading(false);
                return;
            }

            setMsg("All files are valid. Proceeding with upload...");


            // Upload logic.
            const formData = new FormData();
            formData.append("frontImg", files[0]);
            formData.append("backImg", files[1]);
            formData.append("docName", docName.toLocaleUpperCase());

            if (documentId) {
                update({ formData, documentId }, {
                    onSuccess: (data) => {
                        setMsg(data?.message);
                        setLoading(false);
                        setFiles([]);
                        setDocName("");
                        setShowDocUpload(false);
                    }
                });

            } else {
                upload(formData, {
                    onSuccess: (data) => {
                        setMsg(data?.message);
                        setLoading(false);
                        setFiles([]);
                        setDocName("");
                        setShowDocUpload(false);
                    }
                });

            }


        } else {
            setLoading(false);
            setMsg("Exactly 2 files are required or missing name.");
            setFiles([]);
            setDocName("");
        }

    };

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (uploadModelRef.current && !uploadModelRef.current.contains(e.target) && !uploadBtnRef.current.contains(e.target)) {
                setShowDocUpload(false);
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
        }
    }, [])


    return (
        <div ref={uploadModelRef} className=" max-w-[400px] w-full fixed top-1/6 left-1/2 -translate-x-1/2 z-10 p-3 content-center  rounded-xl dark:bg-slate-900 bg-slate-100 shadow-2xl dark:text-slate-50 animate-popIn">

            <h1 className="flex flex-row justify-between items-center text-lg font-titillium font-bold mt-1.5 ">{documentId ? " Document Update" : " Document Upload"} <button onClick={() => setShowDocUpload(false)} className="hover:text-red-500 cursor-pointer"><X /></button></h1>

            <div className="flex flex-col gap-2 mt-3">
                <label htmlFor="docName">Document Name <span className="text-red-500">*</span></label>
                <input onChange={(e) => setDocName(e.target.value)} value={docName} required type="text" id="docName" className="p-1.5 rounded-md outline-4 outline-orange-500/20 border border-orange-500 uppercase" />
            </div>

            <div className="flex flex-col gap-2 mt-5 mb-2.5">
                <p>Front and Back Image <span className="text-red-500">*</span></p>
                <label htmlFor="docFile" className="bg-orange-500/10 text-orange-500 p-2 border border-dashed rounded-md flex justify-center items-center cursor-pointer"><Upload /></label>
                <input onChange={(e) => setFiles(e.target.files)} className="hidden" type="file" accept="image/png, image/jpeg, image/webp" multiple id="docFile" />
            </div>

            {/* File name showing */}
            <ol className="dark:text-green-600 text-green-700 text-sm py-2">
                {files.length > 0 &&
                    [...files].map((f, i) => {
                        if (i < 2) {
                            return <li key={i}>{f.name} - {f.type}</li>
                        };
                    })}
            </ol>

            {msg && <p className="dark:text-orange-600 text-orange-700 text-sm py-2">{msg}</p>}

            <button disabled={loading} onClick={uploadDocFiles} className=" h-11 flex flex-row justify-center items-center relative left-1/2 -translate-x-1/2 my-3 bg-orange-500 w-11/12 px-2 py-2.5 font-bold font-titillium text-lg text-slate-800 rounded-full cursor-pointer " type="submit">{loading ? <span className='loader'></span> : "Submit"}</button>

        </div>
    )
}

export default DocUpload