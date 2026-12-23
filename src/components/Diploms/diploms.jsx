import './diploms.css'

function Diploms({img,alt,title,subtitle}){
    return(
        <div className='dipl-cont'>
            <div className="slide">
            <div className="slide_img">
                <img className="slide-card-img" src={img} alt={alt}/>
            </div>
            <div className="slide_info">
                <span className="slide-title">{title}</span>
                <span className="slide-subtitle"> {subtitle} </span>
            </div>
        </div>
        </div>
    )
        
    
}

export default Diploms