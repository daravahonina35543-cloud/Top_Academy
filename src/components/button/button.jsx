import "./button.css"

function Button({children,className,back,color,size, onClick}){
    return(
        <button className={`button button-${className}`}
        style={{
            backgroundColor: back,
            color: color,
            fontSize:size
        }}
        onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button
