function AdminAddPizzaForm({ form, handleSubmitCreate, handleChange, handleImageChange, serverError }){

    return (
        <>
            <form onSubmit={handleSubmitCreate} className="formPizzaUpdateProfile">

                <div className="pizzaDetailList">

                    <label className="pizzaDetailLabel" htmlFor="name">Nom de pizza :</label>
                    <input
                        className="pizzaDetailValue"
                        type="text"
                        id="name"
                        name="name"
                        maxLength="50"
                        autoComplete="username"
                        placeholder="Nom de la pizza"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label className="pizzaDetailLabel" htmlFor="price">Prix de pizza :</label>
                    <input
                        className="pizzaDetailValue"
                        type="number"
                        id="price"
                        name="price"
                        min="0.1"
                        max="100"
                        step="0.01"
                        placeholder="Prix de la pizza"
                        value={form.price}
                        onChange={handleChange}
                        required
                    />

                    <legend className="pizzaDetailLabel" htmlFor="containsGluten">Contient du Gluten :</legend>
                    <div className="pizzaDetailValue inputRadio">

                        <label>
                            Oui
                            <input
                                className="inputGluten"
                                type="radio"
                                id="containsGluten"
                                name="containsGluten"
                                value="true"
                                checked={form.containsGluten === true}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Non
                            <input
                                className="inputGluten"
                                type="radio"
                                id="containsGluten"
                                name="containsGluten"
                                value="false"
                                checked={form.containsGluten === false}
                                onChange={handleChange}
                                required
                            />
                        </label>

                    </div>

                    <label className="pizzaDetailLabel" htmlFor="description">Description de la pizza :</label>
                    <textarea
                        className="pizzaDetailValue"
                        id="description"
                        name="description"
                        maxLength="250"
                        rows={3}
                        placeholder="Description de la pizza"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />

                    <label className="pizzaDetailLabel" htmlFor="ingredients">Ingredients de la pizza :</label>
                    <input
                        className="pizzaDetailValue"
                        type="text"
                        id='ingredients'
                        name='ingredients'
                        maxLength="250"
                        placeholder="Ingredients de la pizza"
                        value={form.ingredients}
                        onChange={handleChange} required
                    />

                    <label className="pizzaDetailLabel" htmlFor="imageURL">Image de la pizza: </label>
                    <input 
                        className="pizzaDetailValue uploadPizzaImage" 
                        type="file" 
                        id="imageURL" 
                        name="imageURL"
                        accept="image/*"
                        onChange={handleImageChange}
                        required
                    />

                </div>

                <div className="pizzaDetailButtonContainer pizzaDetailButtonContainerError">

                    {serverError && <p className="errorMessage errorServerMessage">{serverError}</p>}

                    <button type="submit" className="pizzaUpdateProfileButton">Ajouter la nouvelle pizza !</button>
                    
                </div>

            </form>
        </>
    );
}

export default AdminAddPizzaForm;
