import './Title.css'

function Title({children,color}){
    return(
        <span className='main-title'
        style={{ color: color }}
        >
            {children}
        </span>
    )
}

export default Title