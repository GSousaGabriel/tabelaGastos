export const toDropDownField = (rawData: any) => {
    return {
        name: rawData.name,
        code: rawData.id
    };
};

export const capitalize = (field: string) => {
    return field[0].toUpperCase() + field.toLowerCase().slice(1);
}