import React, { useState } from 'react'

const images = [
  { id: 1, url: 'https://via.placeholder.com/300x200?text=Image+1', title: 'Image 1' },
  { id: 2, url: 'https://via.placeholder.com/300x200?text=Image+2', title: 'Image 2' },
  { id: 3, url: 'https://via.placeholder.com/300x200?text=Image+3', title: 'Image 3' },
  { id: 4, url: 'https://via.placeholder.com/300x200?text=Image+4', title: 'Image 4' },
]

function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openImage = (image, index) => {
    setSelectedImage(image)
    setCurrentIndex(index)
  }

  const nextImage = () => {
    const next = (currentIndex + 1) % images.length
    setCurrentIndex(next)
    setSelectedImage(images[next])
  }

  const prevImage = () => {
    const prev = (currentIndex - 1 + images.length) % images.length
    setCurrentIndex(prev)
    setSelectedImage(images[prev])
  }

  return (
    <div className="image-gallery">
      <div className="gallery-grid">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.url}
            onClick={() => openImage(image, index)}
            className="gallery-thumbnail"
          />
        ))}
      </div>
      {selectedImage && (
        <div className="gallery-modal" onClick={() => { setSelectedImage(null); setCurrentIndex(0); }}>
          <button className="gallery-nav gallery-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>‹</button>
          <img src={selectedImage.url} className="gallery-fullsize" />
          <button className="gallery-nav gallery-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>›</button>
        </div>
      )}
    </div>
  )
}

export default ImageGallery

