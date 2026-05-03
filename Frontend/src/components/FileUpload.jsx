import React, { useState, useRef } from 'react';
import '../styles/Pages.css';

const FileUpload = ({ onFileUpload, acceptedTypes = "*", maxSize = 10 }) => {
    const [files, setFiles] = useState([]);
    const [isDragOver, setIsDragOver] = useState(false);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        handleFiles(droppedFiles);
    };

    const handleFileSelect = (e) => {
        const selectedFiles = Array.from(e.target.files);
        handleFiles(selectedFiles);
    };

    const handleFiles = (newFiles) => {
        const validFiles = newFiles.filter(file => {
            const sizeInMB = file.size / (1024 * 1024);
            return sizeInMB <= maxSize;
        });

        if (validFiles.length !== newFiles.length) {
            alert(`Certains fichiers dépassent la taille maximale de ${maxSize}MB`);
        }

        setFiles(prev => [...prev, ...validFiles]);
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const uploadFiles = async () => {
        if (files.length === 0) return;

        setUploading(true);
        try {
            for (const file of files) {
                await onFileUpload(file);
            }
            setFiles([]);
            alert('Fichiers uploadés avec succès !');
        } catch (error) {
            alert('Erreur lors de l\'upload : ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const getFileIcon = (fileName) => {
        const extension = fileName.split('.').pop().toLowerCase();
        const iconMap = {
            pdf: '📄',
            doc: '📝',
            docx: '📝',
            xls: '📊',
            xlsx: '📊',
            ppt: '📽️',
            pptx: '📽️',
            jpg: '🖼️',
            jpeg: '🖼️',
            png: '🖼️',
            gif: '🖼️',
            mp4: '🎥',
            avi: '🎥',
            zip: '📦',
            rar: '📦',
            txt: '📄'
        };
        return iconMap[extension] || '📄';
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <>
            <div
                className={`upload-zone ${isDragOver ? 'dragover' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={acceptedTypes}
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                />

                <div className="upload-icon">📁</div>
                <div className="upload-text">
                    Glissez-déposez vos fichiers ici ou cliquez pour sélectionner
                </div>
                <div className="upload-hint">
                    Formats acceptés: {acceptedTypes} • Taille max: {maxSize}MB par fichier
                </div>
            </div>

            {files.length > 0 && (
                <div className="file-list">
                    <h4 style={{
                        margin: '0 0 var(--spacing-4) 0',
                        color: 'var(--secondary-900)',
                        fontSize: 'var(--font-size-lg)'
                    }}>
                        Fichiers sélectionnés ({files.length})
                    </h4>

                    {files.map((file, index) => (
                        <div key={index} className="file-item">
                            <div className="file-icon">
                                {getFileIcon(file.name)}
                            </div>
                            <div className="file-info">
                                <div className="file-name">{file.name}</div>
                                <div className="file-size">{formatFileSize(file.size)}</div>
                            </div>
                            <div className="file-actions">
                                <button
                                    className="file-download"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const url = URL.createObjectURL(file);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = file.name;
                                        a.click();
                                        URL.revokeObjectURL(url);
                                    }}
                                >
                                    📥 Télécharger
                                </button>
                                <button
                                    className="file-delete"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(index);
                                    }}
                                >
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}

                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-3)',
                        marginTop: 'var(--spacing-4)',
                        justifyContent: 'flex-end'
                    }}>
                        <button
                            className="btn btn-secondary-enhanced"
                            onClick={() => setFiles([])}
                            disabled={uploading}
                        >
                            Annuler
                        </button>
                        <button
                            className="btn btn-primary-enhanced"
                            onClick={uploadFiles}
                            disabled={uploading}
                        >
                            {uploading ? 'Upload en cours...' : 'Uploader les fichiers'}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default FileUpload;