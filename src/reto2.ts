interface Admin {
    name: string;
    role: 'superadmin';
    permissions: string[];
}
interface Guest {
    name: string;
    role: 'guest';
}
type User = Admin|Guest;
function getWelcomeMessage(user: User){
    if (user.role === 'superadmin') {
        return `Bienvenido Administrador ${user.name}, tienes ${user.permissions.length} permiso${user.permissions.length === 1 ? '' : 's'}`;
    } else {
        return `Hola ${user.name}, eres un invitado`
    }
    
}
