function Modal({ isOpen, onClose, children, styleModalContent }){
    
    if (!isOpen) {
        return null
    };

    return (

        <div className="modal-overlay-container">

            <div className={`modal ${styleModalContent}`} onClick={(e) => e.stopPropagation()}>

                <button className="modal-close" onClick={onClose}>x</button>

                {children}

            </div>

        </div>
    );
}

export default Modal;
