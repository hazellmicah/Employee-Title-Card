// destructure the props object into its specific keys

const UserData = ({quotes}) => {
  return (
    <div className="mb-6">
    			// access object keys with the dot operator
          <p>Name: {quotes.name}</p>
          <p>title: {quotes.title}</p>
          <p>bio: {quotes.bio}</p>
          <p>Square of Number: {quotes.sqNum}</p>
        </div>
  )
}

export default UserData