export default function Button({

    children,

    variant="primary",

    onClick,

    disabled=false,

    type="button"

}){

    return(

        <button

            type={type}

            disabled={disabled}

            onClick={onClick}

            className={`btn btn-${variant}`}

        >

            {children}

        </button>

    )

}