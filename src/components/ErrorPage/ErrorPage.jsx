import React from 'react';

const ErrorPage = () => {
    return (
        <div>
            <div className="card max-w-md mx-auto shadow-xl">
                <figure>
                    <img className=''
                        src="https://thumbs.dreamstime.com/b/error-d-people-upset-metaphor-43976249.jpg"
                        alt="Shoes" />
                </figure>
                <div className="card-body text-center">
                    <h2 className="card-title text-5xl font-extrabold">
                        ERROR
                    </h2>
                    <p>Oops—system tripped. Try once more.</p>

                </div>
            </div>
        </div>
    );
};

export default ErrorPage;