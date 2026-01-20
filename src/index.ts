type User = {
    name: string
    age?: number
}

const user: User = { name: 'John' }

if (user.age !== undefined) {
    console.log(user.age)
}

console.log(user?.age)
console.log(user.age ?? 'Age not provided')
