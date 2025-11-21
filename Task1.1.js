const Promise = new Promise ((resolve, reject) => {
    setTimeout (() => {
        resolve ("Promise completed!");
    }, 2000) ;
})

myPromise.then(message => {
    console.log(message);
})