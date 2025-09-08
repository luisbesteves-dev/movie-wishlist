import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Card from "../Card";
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import styles from './SavedMediaModal.module.css'
import clsx from 'clsx';

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children?: ReactNode;
    apiKey: string;
}



const Modal: React.FC<ModalProps> = ({ open, onClose, apiKey, children }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [savedMediaIds, setSavedMediaIds] = useState<string[]>([]);

    useEffect(() => {
        if (open) {
            dialogRef.current?.showModal();
            const savedMediaList = localStorage.getItem("savedMedia") || "";
            setSavedMediaIds(savedMediaList.split(","));

        } else {
            dialogRef.current?.close();
        }
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            className={clsx(
                styles.modal,
                "saved-media-modal fixed inset-0 m-auto p-6 rounded-lg bg-stone-800 shadow-lg max-w-lg w-full h-3/4"
            )}
        >
            <div className="flex flex-col h-full w-full gap-4">
                <div className="modal-header flex-0 flex flex-row items-center">
                    <div className="empty-space flex-1 h-full"></div>
                    <h2 className="flex-1 text-lg font-normal w-full text-center text-stone-100">Saved media list</h2>
                    <div className="close-button flex-1 h-full flex flex-row justify-end items-center">
                        <CancelRoundedIcon onClick={onClose} className="text-stone-600 cursor-pointer transition-all duration-300 ease-in-out hover:text-stone-500" />
                    </div>
                </div>
                {children}
                <div className="saved-media-list w-full flex-1 flex flex-col gap-2 overflow-auto pr-1">
                    {savedMediaIds.map((mediaId) => (
                        <Card id={mediaId} listMode={true} apiKey={apiKey} />
                    ))}
                </div>
            </div>

        </dialog>
    );
};

export default Modal;
