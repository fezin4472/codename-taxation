/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import CustomField from "../../components/CustomField/CustomField";
import Main from "../../components/Main/Main";
import { useParams } from "react-router-dom";
import { saveVehicle, searchVehicles } from  "../../services/vehicles.service"
import { toast, Zoom } from "react-toastify";
import Customizedbutton from "../../components/CustomizedButton/CustomizedButton";

function VEHCILEREGISTER () {
    const [formVehicle, setFormVehicle] = useState({
        brand: "",
        model: "",
        version: "",
        mileage: "",
        year: "",
        price: "",
        plate: "",
        confirmPlate: "",
    });

    const params = useParams();
    useEffect(() => {
        if (params.id) {
            const vehicleToEdit = searchVehicles().find(
                (item) => item.id === +params.id,
            );

            if (vehicleToEdit) {
                setFormVehicle((prev) => ({
                    ...prev,
                    ...vehicleToEdit
                }));
            }
        }
    }, [params.id]);

    const save = () => {
        try {
            if (
                !formVehicle.brand.trim() || !formVehicle.model.trim() || !formVehicle.version.trim() ||
                !formVehicle.mileage.trim() || !formVehicle.year.trim() || !formVehicle.price.trim() ||
                !formVehicle.plate.trim()
            ) {
                toast.warn("OBRIGATORY FILL", { theme: "colored" , transition: Zoom });
                return;
            }

            if (formVehicle.plate !== formVehicle.confirmPlate) {
                throw new Error("PLATES NOT THE SAME");
            }

            saveVehicle(formVehicle);
            toast.success("vehicle saved", { theme: "colored" , transition: Zoom });
        } catch (error) {
            toast.error(error.message, { theme: "colored" , transition: Zoom });
        }
    }
    
    return (
        <Main title="CADASTRA UM VEÍCULO" returnTo="/">
            <CustomField
                type="text"
                label="Marca"
                value={formVehicle.brand}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, brand: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="Modelo"
                value={formVehicle.model}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, model: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="Versão"
                value={formVehicle.version}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, version: e.target.value})
                }
            />
            <CustomField
                type="number"
                label="Quilometragem"
                value={formVehicle.mileage}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, mileage: e.target.value})
                }
            />
            <CustomField
                type="number"
                label="Ano"
                value={formVehicle.year}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, year: e.target.value})
                }
            />
            <CustomField
                type="number"
                label="Preço"
                value={formVehicle.price}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, price: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="Placa"
                value={formVehicle.plate}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, plate: e.target.value})
                }
            />
            <CustomField
                type="text"
                label="Confirmar Placa"
                value={formVehicle.confirmPlate}
                onChange={(e) =>
                    setFormVehicle({ ...formVehicle, confirmPlate: e.target.value})
                }
            />

            <Customizedbutton type="secondary" onClick={save}>
                CADASTRAR
            </Customizedbutton>
        </Main>
    );
}

export default VEHCILEREGISTER;