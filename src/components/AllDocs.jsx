import { Eye, EyeOff, Link, SquarePen, Trash } from "lucide-react";
import { useInfiniteDocuments } from '../hooks/useInfiniteDocsQuery';
import { useInView } from 'react-intersection-observer';
import formatTime from "../Utils/format-time";
import { useDebounce } from "../hooks/useDebounce";
import React, { useEffect } from "react";
import { useDocToPublic } from "../hooks/useDocToPublic";
import { useDocToPrivate } from "../hooks/useDocToPrivate";
import { useDeleteDocuments } from "../hooks/useDeleteDocument";

const AllDocs = ({ searchTerm, setShowDocUpload, setDocumentId }) => {

    const debouncedSearch = useDebounce(searchTerm);
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteDocuments(debouncedSearch);
    const { ref, inView } = useInView();
    const { mutate: docToPublic, isPending: toPublicPending } = useDocToPublic();
    const { mutate: docToPrivate, isPending: toPrivatePending } = useDocToPrivate();
    const { mutate: deleteDoc, isPending } = useDeleteDocuments();

    // Auto-fetch more when scrolled into view.
    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage();
        }
    }, [inView, hasNextPage]);

    return (
        <div className=" flex flex-wrap justify-evenly  gap-10 p-4 dark:bg-slate-900/50 bg-slate-50 rounded-b-xl ">

            {data.pages.map((page, i) => (

                <React.Fragment key={i}>
                    {page.docs.map((doc) => (
                        <div key={doc.id} className="relative w-fit dark:bg-slate-800/50 bg-slate-50 rounded-xl p-1 outline outline-slate-600/20 shadow">
                            <img src={doc.docFiles[0]?.url} alt="Doc Image" className="w-[350px] h-[175px] object-center object-contain rounded-t-xl bg-orange-50" />
                        
                            {doc.isPublic && <button onClick={() => window.location.assign(`/doc-view/${encodeURIComponent(doc.id)}`)} className="absolute right-5 top-5 bg-orange-300/10 text-orange-500 p-2 rounded-full border border-orange-500/20 shadow hover:scale-105 cursor-pointer"><Link size={18} /></button>}
                          
                            <div className="dark:bg-slate-900/40 bg-slate-100/50 rounded-b-xl px-3.5 py-1.5 dark:text-slate-200 text-slate-700">
                                <h1 className="font-titillium font-semibold text-lg">{doc.docName}</h1>
                                <p className="font-titillium text-sm text-orange-500/50">{formatTime(doc.createdAt)}</p>

                                <div className=" flex justify-around items-center p-2 mt-2 border-t border-orange-500/20 text-slate-800">
                                    <button disabled={ toPublicPending || toPrivatePending } onClick={ () => doc.isPublic ? docToPrivate(doc.id) : docToPublic(doc.id)} className="bg-orange-500/80 p-2 rounded-full hover:bg-orange-500 cursor-pointer">{doc.isPublic ? <Eye strokeWidth={1.5} /> : <EyeOff strokeWidth={1.5} />}</button>
                                    <button onClick={() => { setDocumentId(doc.id); setShowDocUpload(true); }}  className="bg-orange-500/80 p-2 rounded-full hover:bg-orange-500 cursor-pointer"><SquarePen strokeWidth={1.5} /></button>
                                    <button disabled={isPending} onClick={ () => deleteDoc(doc.id)} className="bg-orange-500/80 p-2 rounded-full hover:bg-orange-500 cursor-pointer"><Trash strokeWidth={1.5} /></button>
                                </div>

                            </div>
                        </div>
                    ))}
                </React.Fragment>
            ))}

            <div ref={ref} className="relative w-[350px]  content-center text-center text-lg  dark:text-slate-50 animate-pulse">
                {isFetchingNextPage && <p>Loading more...</p>}
                {!hasNextPage && <p>No more documents !</p>}
            </div>

        </div>


    )
}

export default AllDocs