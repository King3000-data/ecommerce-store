'use client';

import Gallery from '@/components/gallery';
import Info from '@/components/info';
import Modal from '@/components/ui/modal';
import usePreviewModal from '@/hooks/use-preview-modal';

const PreviewModal = () => {
  const isOpen = usePreviewModal((s) => s.isOpen);
  const onClose = usePreviewModal((s) => s.onClose);
  const product = usePreviewModal((s) => s.data);

  if (!product) return null;

  return (
    <Modal open={isOpen} onClose={onClose} title={product.name}>
      <div className="grid w-full grid-cols-1 items-start gap-8 sm:grid-cols-2">
        <Gallery images={product.images} alt={product.name} />
        <Info data={product} compact onAdded={onClose} />
      </div>
    </Modal>
  );
};

export default PreviewModal;
