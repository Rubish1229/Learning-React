import 'bootstrap/dist/css/bootstrap.min.css'

function ButtonContainer({ onButtonClick }) {

    let buttons = [
        '9', '8', '7', '/',
        '6', '5', '4', '*',
        '3', '2', '1', '-',
        '0', '.', 'ANS', '+',
        'C', '='
    ];

    return (
        <>
            <div className="container mt-2">
                <div className="row g-2">
                    {
                        buttons.map((btn, index) => {
                            return (
                                <div className="col-4" key={index}>
                                    <button
                                        className="btn btn-primary w-100"
                                        onClick={() => onButtonClick(btn)}
                                    >
                                        {btn}
                                    </button>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default ButtonContainer;