import './Title.css'

function Title({children}){
    return(
        <span className='main-title'>
            {children}
        </span>
    )
}

export default Title