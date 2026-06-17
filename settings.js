module.exports = {
    uiPort: process.env.PORT || 1880,
    userDir: '/data',
    flowFile: 'flows.json',

    adminAuth: {
        type: "credentials",
        users: [{
            username: "admin",
            password: "$2b$08$replacewithyourbcrypthash",
            permissions: "*"
        }]
    },

    functionGlobalContext: {},

    logging: {
        console: {
            level: "info",
            metrics: false,
            audit: false
        }
    }
}