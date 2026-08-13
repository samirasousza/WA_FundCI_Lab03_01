const greeting = 'world'

function hello(world: string = greeting): string {
    if (world === 'webAcademy') {
        return "Hi WebAcademy!"
    }
    return `Hello ${world}!`
}

export default hello;