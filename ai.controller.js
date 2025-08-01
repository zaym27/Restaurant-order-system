const axios = require('axios');


class AIController {
    constructor() {

    }


    async getGroupTypes () {
        try {
            const response = await axios.get(`${process.env.ML_URL}/getGroupsTypes`);
            const data = response.data;
            return {groups:data.types}
        } catch (error) {
            console.error("Error While getting groups types, ", error);
        }
    }
}

export default AIController;