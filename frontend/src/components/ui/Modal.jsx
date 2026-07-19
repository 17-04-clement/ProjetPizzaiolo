function Modal({ isOpen, onClose, children, styleModalContent }){
    
    if (!isOpen) {
        return null
    };

    return (

        <div className="modalOverlay">

            <div className={`modal ${styleModalContent}`} onClick={(e) => e.stopPropagation()}>

                <button className="modalClose" onClick={onClose}>x</button>

                {children}

            </div>

        </div>
    );
}

export default Modal;
