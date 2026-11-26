import { useNavigate } from "react-router-dom";
import CustomField from "../../components/CustomField/CustomField";
import Customizedbutton from "../../components/CustomizedButton/CustomizedButton";
import Main from "../../components/Main/Main";
import { logoutUser, searchLoggedUser } from "../../services/user.service";
import { useState } from "react";
import Avatar from "./components/Avatar/Avatar"

function USERPROFILE () {
    const navigate = useNavigate();
    const loggedUser = searchLoggedUser();

    const [photoUser, setPhotoUser] = useState();

    const leave = () => {
        if (confirm("deseja sair ponto de interrogação")) {
            logoutUser();
            navigate("/login")
        }
    }

    return (
        <Main title="MEU PERFIL">
            <label htmlFor="userPicture">
                <Avatar name={loggedUser.name} image={photoUser}/>
                <CustomField
                    id="userPicture"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                        const image = e.target.files[0]
                        if (image) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                                setPhotoUser(event.target.result)
                            };
                            reader.readAsDataURL(image);
                        }
                    }}
                />
                <CustomField label="nome" value={loggedUser.name} disabled />
                <CustomField label="e-mail" value={loggedUser.email} disabled/>

                <Customizedbutton type="primary" onClick={leave}>sair</Customizedbutton>
            </label>
        </Main>
    );
}

export default USERPROFILE;