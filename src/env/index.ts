const env = {
    APP_TOKEN: process.env.NEXT_PUBLIC_APP_TOKEN,
    production: process.env.NODE_ENV === 'production'
}

export default env