import React, { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import CustomButton from '../Buttons/CustomButton';
import getCroppedImg from '@/utils/canvasUtils';
import styles from './ImageCropperModal.module.scss';
import { createPortal } from 'react-dom';

interface ImageCropperModalProps {
    imageSrc: string;
    cropShape?: 'rect' | 'round';
    aspectRatio?: number;
    onCancel: () => void;
    onCropComplete: (croppedImage: Blob) => void;
}

const ImageCropperModal: React.FC<ImageCropperModalProps> = ({
    imageSrc,
    cropShape = 'rect',
    aspectRatio = 1,
    onCancel,
    onCropComplete,
}) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const onCropChange = (crop: { x: number; y: number }) => {
        setCrop(crop);
    };

    const onZoomChange = (zoom: number) => {
        setZoom(zoom);
    };

    const onCropCompleteHandler = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleSave = async () => {
        if (!croppedAreaPixels) return;
        try {
            const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
            if (croppedImage) {
                onCropComplete(croppedImage);
            }
        } catch (e) {
            console.error(e);
        }
    };

    // Portal to mount directly to body to avoid z-index issues
    // Just handling simple return for now, but Portal is cleaner for Modals
    // Assuming simple component rendering for this step
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContainer}>
                <div className={styles.cropContainer}>
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={aspectRatio}
                        cropShape={cropShape}
                        showGrid={false}
                        onCropChange={onCropChange}
                        onZoomChange={onZoomChange}
                        onCropComplete={onCropCompleteHandler}
                    />
                </div>
                <div className={styles.controls}>
                    <div className={styles.sliderContainer}>
                        <label>Zoom</label>
                        <input
                            type="range"
                            value={zoom}
                            min={1}
                            max={3}
                            step={0.1}
                            aria-labelledby="Zoom"
                            onChange={(e) => setZoom(Number(e.target.value))}
                        />
                    </div>
                    <div className={styles.buttons}>
                        <CustomButton
                            onClick={onCancel}
                            background="bg-transparent"
                            textColor="txt-white"
                            border="bd-white"
                        >
                            ANNULER
                        </CustomButton>
                        <CustomButton
                            onClick={handleSave}
                            background="bg-pink"
                            textColor="txt-black"
                        >
                            VALIDER
                        </CustomButton>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageCropperModal;
