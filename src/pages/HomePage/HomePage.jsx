import { useNavigate } from "react-router-dom";
import Customizedbutton from "../../components/CustomizedButton/CustomizedButton";
import Main from "../../components/Main/Main";


function HOMEPAGE () {
    const navigate = useNavigate();

    return (
        <Main title="DESTAQUES">
            <div>
                <img src="./livina.jpg" alt="nissan livina" width={400} />
            </div>

            <Customizedbutton
                type="primary"
                onClick={() => navigate('/register-v')}
            >
                registrar
            </Customizedbutton>
            <Customizedbutton
                type="secondary"
                onClick={() => navigate('/list')}
            >
                lista
            </Customizedbutton>

        </Main>
    );
}

export default HOMEPAGE;