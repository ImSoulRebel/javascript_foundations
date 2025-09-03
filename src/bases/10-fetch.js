const apiKey = 'kKhJ51wdjvjZWEZ48jrmH5dOgUR1G6pS';

const httpRes = fetch(`http://api.giphy.com/v1/gifs/random?api_key=${apiKey}`);

// httpRes.then((res) => {
//     console.log("res", res);
//     res.json().then((data) => {
//         console.log("data", data)
//     });
// }).catch(console.warm);

// Promesa en cadena, mas limpio
httpRes
    .then((res) => res.json())
    .then(({ data }) => {
        const { gifUrl } = data.images.original;
        const img = document.createElement('ímg');
        img.src = gifUrl;

        document.body.append(img);
    })
    .catch(console.warm);