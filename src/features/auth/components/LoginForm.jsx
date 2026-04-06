

export const LoginForm = () => {
  return (
    <form action="" className="space-y-s">
      <div>
        <label htmlFor=""
          className="block text-sm font-medium text-gray-800 mb-1.5"        
        >
          email o usuario
        </label>
        <input 
        id="emailOrUsername"
        type="text"
        placeholder="correo@ejemplo.com o usuario"
        className="w-full px-3 py-2 "
        />
      </div>
    </form>
  )
}
