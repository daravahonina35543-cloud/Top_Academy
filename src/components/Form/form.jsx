import './form.css'

function Form({children}){
    return(
        <form>
            <input type='text' className='form' placeholder={children}>
                
            </input>
        </form>
    )
}

export default Form