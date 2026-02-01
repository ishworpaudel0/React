interface MomoProps {
    meat: string;
    description: string;
}

const Momo = (props: MomoProps) => {
    return (
        <div className="momo-bg">
            <h1>Delicious {props.meat} Momo!</h1>
            <p>{props.description}</p>
        </div>
    )
}

export default Momo;