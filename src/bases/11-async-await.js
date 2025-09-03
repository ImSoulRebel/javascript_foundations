
const getImage = async () => {
    try {
        const apiKey = 'kKhJ51wdjvjZWEZ48jrmH5dOgUR1G6pS';
        const httpRes = await fetch(`http://api.giphy.com/v1/gifs/random?api_key=${apiKey}`);
        const { data } = await httpRes.json();

        const { url } = data.images.original;
        console.log(url);

        const img = document.createElement('img');
        img.src = url;
        document.body.append(img);
    } catch (error) {
        console.err(error);
    }


}

getImage();