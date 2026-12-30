import { useState } from "react"
import STAR from "../images/icon-star.svg"
import THANK_YOU from "../images/illustration-thank-you.svg"
import "./rating.css"
const Rating = () => {
    const [rating, setRating] = useState<number>(0)
    const [submitted, setSubmitted] = useState<boolean>(false)
    const BUTTON_ARRAY = new Array(1,2,3,4,5)

    const handleRatingSelect = (r:number) => {
        setRating(r)
    }
    return <div className="rating-container">
        {!submitted && <>
            <div className="icon-container">
                <img className="icon" src={STAR} alt="Star" />
            </div>
            <h2>How did we do?</h2>
            <p className="rating-text">Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!</p>
            <div className="button-container">
                {BUTTON_ARRAY.map(b => (
                    <button onClick={()=>handleRatingSelect(b)} className={`rating-button ${rating === b && 'active-rating-button'}`}>{b}</button>
                ))}
            </div>
            <div className="submit-container">
                <button disabled={rating<1 || rating>5} className="submit-button" onClick={()=>setSubmitted(true)}>SUBMIT</button>
            </div>
        </>}
        {submitted && <>
            <div className="submitted-image-container">
                <img src={THANK_YOU} alt="Thank you!" />
            </div>
            <div className="submitted-rating-badge">
                {'You selected '+rating+' out of 5'}
            </div>
            <h2 className="submitted-title">Thank you!</h2>
            <p className="submitted-para">We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!</p>
        </>}
    </div>
}

export default Rating