import { useState } from "react";
import CustomField from "../../components/CustomField/CustomField";
import Main from "../../components/Main/Main";
import { toast, Zoom } from "react-toastify";
import Customizedbutton from "../../components/CustomizedButton/CustomizedButton";
import { newUser } from "../../services/user.service";
import "./UserRegister.css"
import { CPF_MASK, FormatWithMask } from "../../utils/FormatWithMask";
// import ValidateCPF from "../../utils/ValidateCPF";
import ValidateEmail from "../../utils/ValidateEmail";

function USERREGISTER () {
    const [formUser, setFormUser] = useState({
        name: "",
        address: "",
        cpf: "",
        birthdate: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const save = () => {
        try {
            if (
                !formUser.name.trim() || !formUser.address.trim() ||
                !formUser.birthdate.trim() || !formUser.email.trim() || !formUser.password.trim()
            ) {
                throw new Error ("OBRIGATORY FILL");
            }

            if (!ValidateEmail(formUser.email)) {
                throw new Error ("INVALID EMAIL");
            }

            // if (!formUser.cpf.trim() && !ValidateCPF(formUser.cpf)) {
            //     throw new Error ("INVALID CPF");
            // }

            if (formUser.password !== formUser.confirmPassword) {
                throw new Error ("NOT THE SAME PASSWORD");
            }

            newUser(formUser);
        } catch (error) {
            toast.error(error.message, { theme: "colored", transition: Zoom})
        }
    }

    return (
        <Main title="CADASTRE-SE">
            <CustomField
                type="text"
                label="Nome"
                value={formUser.name}
                onChange={(e) =>
                    setFormUser({ ...formUser, name: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="Endereço"
                value={formUser.address}
                onChange={(e) =>
                    setFormUser({ ...formUser, address: e.target.value})
                }
            />
            <CustomField
                label="CPF"
                value={formUser.cpf}
                onChange={(e) =>
                    setFormUser({ ...formUser, cpf: FormatWithMask(e.target.value, CPF_MASK), })
                }
            />
            <CustomField
                type="date"
                label="Data de nascimento"
                value={formUser.birthdate}
                onChange={(e) => 
                    setFormUser({ ...formUser, birthdate: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="E-Mail"
                value={formUser.email}
                onChange={(e) =>
                    setFormUser({ ...formUser, email: e.target.value})
                }
            />
            <CustomField
                type="password"
                label="Senha"
                value={formUser.password}
                onChange={(e) =>
                    setFormUser({ ...formUser, password: e.target.value})
                }
            />
            <CustomField
                type="password"
                label="Confirmar senha"
                value={formUser.confirmPassword}
                onChange={(e) => 
                    setFormUser({ ...formUser, confirmPassword: e.target.value})
                }
            />

            <Customizedbutton type="secondary" onClick={save}>CADASTRAR</Customizedbutton>
        </Main>
    );
}

export default USERREGISTER;