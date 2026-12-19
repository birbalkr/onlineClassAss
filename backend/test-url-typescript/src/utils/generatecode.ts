const generatecode = () => {
    const mainstring = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRESTUVWXYZ1234567890";
    let shortcode = "";
    for (let i = 0; i < 6; i++) {
        shortcode += mainstring.charAt(Math.floor(Math.random() * 62))
    }

    return shortcode
}

export default generatecode