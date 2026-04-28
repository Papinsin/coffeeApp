import ReactDom from 'react-dom'

export default function Modal (props){
    const {children , handleClosingModal} = props    
    return ReactDom.createPortal(
        <div className='modal-container'>
            <div onClick={handleClosingModal} className='modal-underlay'>
                <div className="modal-content" key={children} onClick={(e) => e.stopPropagation()}>
                    {children}
                </div>
            </div>

        </div>,
        document.getElementById("portal")
    )
}