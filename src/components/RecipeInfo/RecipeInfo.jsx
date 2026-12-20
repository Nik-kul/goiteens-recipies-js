import PropTypes from "prop-types";
import "RecipeInfo.css";
const RecipeInfo = ({ text,icon }) => {
    return (
        <div className="recipe-info">
            <h2>{text}</h2>
            <p>{description}</p>
            <ul>
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <p>Cooking Time: {recipe.cookingTime} minutes</p>
        </div>
    );
}

RecipeInfo.propTypes = {
text: PropTypes.string.isRequired,
icon: PropTypes.element.isRequired
};