import './coursecard.css'

function CourseCard({title,subtitle,img,alt}){
    return (
        <div className='course-cont'>
            <div className='course-text'>
                <span className='course-subtitle'>
                    {subtitle}
                </span>
                <span className='course-title'>
                    {title}
                </span>
            </div>
            <img src={img} className='course-img' alt={alt}/>
        </div>
        
    )
}

export default CourseCard