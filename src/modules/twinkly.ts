import { Light, rgbColor } from "xled-js";

async function run() {
    // 1. Connect to your device
    const device = new Light("10.0.0.237"); // Replace with your Twinkly's IP

    // 2. Get the device's name
    console.log(`This device is called ${await device.getName()}`);

    // 3. Set to a solid color
    await device.setBrightness(100);
    let red: rgbColor = {
        red: 255,
        green: 0,
        blue: 0,
    };
    await device.setMode("color");
    await device.setRGBColor(red);

    // 4. Later, play a built-in effect
    // First, log in
    await device.login();
    // Get a list of movies
    let listOfMovies = await device.getListOfMovies();
    console.log("Available effects:", listOfMovies);
    // Set the device to 'movie' mode to play an effect
    await device.setMode("movie");
}

run();