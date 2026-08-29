function UpdatePizzaCustomForm({ form, handleSubmitUpdate, handleChange, serverError }) {

    return (
        <>
            <form onSubmit={handleSubmitUpdate} className="form-field--pizza">

                <div className="details-collection">

                    <label className="details-label" htmlFor="name">Nom de pizza:</label>
                    <input
                        className="details-value"
                        type="text"
                        id='name'
                        name='name'
                        maxLength="50"
                        autoComplete="username"
                        placeholder="Nom de la pizza"
                        value={form.name}
                        onChange={handleChange} 
                        required
                    />

                    <legend className="details-label" htmlFor="containsGluten"> Gluten: </legend>
                    <div className="details-value radio-container--gluten">
                        <label>
                            Oui
                            <input
                                className="input-gluten"
                                type="radio"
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
                                className="input-gluten"
                                type="radio"
                                name="containsGluten"
                                value="false"
                                checked={form.containsGluten === false}
                                onChange={handleChange}
                                required
                            />
                        </label>
                    </div>

                    <label className="details-label" htmlFor="description">Description:</label>
                    <textarea
                        className="details-value"
                        id="description"
                        name="description"
                        maxLength="250"
                        rows={3}
                        placeholder="Description de la pizza"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />

                    <label className="details-label" htmlFor="ingredients">Ingredients:</label>
                    <input 
                        className="details-value"
                        type="text"
                        id="ingredients"
                        name="ingredients"
                        maxLength="250"
                        placeholder="Ingredients de la pizza"
                        value={form.ingredients}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="actions-button-container actions-error-container">

                    {serverError && <p className="errorMessage">{serverError}</p>}

                    <button type="submit" className="action-button" >Mettre à jour la pizza</button>

                </div>
                
            </form>
        </>
    );

}

export default UpdatePizzaCustomForm;
