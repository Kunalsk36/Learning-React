function Card({title = "Coffee"}){
    return (
        <div className="bg-white text-black w-96 rounded-2xl mt-10">
            <img
              className="rounded-t-2xl"
              src="https://plus.unsplash.com/premium_photo-1674327105074-46dd8319164b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Coffee-image"
            />
            <h2 className="text-2xl font-medium text-center m-4">{title}</h2>
            <p className="text-md">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Dignissimos maiores asperiores in optio et animi earum, quae unde
              vero aliquam iste, quidem eum! Id, inventore.
            </p>
          </div>
    )
}

export default Card;