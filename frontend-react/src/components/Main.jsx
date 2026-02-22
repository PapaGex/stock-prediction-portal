import React from 'react'

const Main = () => {
    return (
        <>
            <div className='container'>
                <div className='p-5 text-center bg-light-dark rounded'>
                    <h1 className='text-light'>Stock Prediction Portal</h1>
                    <p className='text-light lead'>This is a prediction application built with Django and react, using machine learning techniques to forecast future stock prices. it employs Kerasand uses the 100 day and 200n day moving averages to inform trading decisions.</p>
                    <Button text="Login" class="btn-outline-info"/>
                </div>
            </div>
        </>
    )    
}

export default Main