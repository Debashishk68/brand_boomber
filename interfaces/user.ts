interface User {
    'id': String;
    'name': String;
    'email': String;
    'phone': String;
    'password': String;
    'isAdmin': Boolean;

}

interface UserLogin {
    'email': String;
    'password': String;
}


interface UserModel{
    createUser: (user: User) => Promise<User>;
    getUserByEmail: (email: String) => Promise<User | null>;
    getUserById: (id: String) => Promise<User | null>;
    updateUser: (id: String, user: Partial<User>) => Promise<User | null>;
    deleteUser: (id: String) => Promise<boolean>;
}

