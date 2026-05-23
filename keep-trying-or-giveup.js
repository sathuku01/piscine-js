function retry(count, callback) {
    return async function (...args) {
        let attempts = 0

        while (true) {
            try {
                return await callback(...args)
            } catch (err) {
                if (attempts >= count) {
                    throw err
                }

                attempts++
            }
        }
    }
}

function timeout(delay, callback) {
    return (...args) => {
        return new Promise((resolve, reject) => {
            const id = setTimeout(() => {
                reject(new Error('timeout'))
            }, delay)

            Promise.resolve(callback(...args))
                .then(value => {
                    clearTimeout(id)
                    resolve(value)
                })
                .catch(err => {
                    clearTimeout(id)
                    reject(err)
                })
        })
    }
}