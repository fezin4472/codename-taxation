import { useState } from "react";
import CustomField from "../../components/CustomField/CustomField";
import Customizedbutton from "../../components/CustomizedButton/CustomizedButton";
import Main from "../../components/Main/Main";
import { toast, Zoom } from "react-toastify";
import { loginUser } from "../../services/user.service";
import { useNavigate } from "react-router-dom";

function LOGINPAGE () {
    const navigate = useNavigate();

    const [formLogin, setFormLogin] = useState({
        email: "",
        password: "",
    });

    const enter = () => {
        try {
            if (!formLogin.email || !formLogin.password) {
                throw new Error("OBRIGATORY FILL")
            }

            loginUser(formLogin);
            navigate("/");
        } catch (error) {
            toast.error(error.message, { theme: "colored", transition: Zoom });
        }
    };

    return (
        <Main>
            <h2 className="LoginPage-title">ENTRAR</h2>
            <CustomField
                type="email"
                label="E-MAIL"
                value={formLogin.email}
                onChange={(e) =>
                    setFormLogin({ ...formLogin, email: e.target.value})
                }
            />
            <CustomField
                type="password"
                label="SENHA"
                value={formLogin.password}
                onChange={(e) =>
                    setFormLogin({ ...formLogin, password: e.target.value})
                }
            />
            <Customizedbutton type="secondary" onClick={enter}>ENTRAR</Customizedbutton>
        </Main>
    );
}

export default LOGINPAGE;