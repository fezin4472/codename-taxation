import { SEARCHONLOCALSTORAGE, SAVEONLOCALSTORAGE } from "./localstorage.service"

export const saveVehicle = (vehicle) => {
    const vehicles = SEARCHONLOCALSTORAGE("vehicles") || [];

    const registeredVehicle = vehicles.some((v) => v.plate === vehicle.plate)

    if (registeredVehicle) {
        throw new Error("VEHICLE ALREADY REGISTERED.");
    }

    if (!vehicle.id) {
        vehicle.id = Date.now();
        vehicles.push(vehicle);
    } else {
        const index = vehicles.findIndex((v) => v.id === vehicle.id);
        vehicles[index] = vehicle;
    }

    SAVEONLOCALSTORAGE("vehicles", vehicles);
};

export const searchVehicles = () => {
    return SEARCHONLOCALSTORAGE("vehicles") || [];
}