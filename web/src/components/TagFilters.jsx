import { Select, Space } from "antd";

export default function TagFilters({ filters, onFilterChange }) {
	return (
		<Space wrap>
			<Select
				placeholder="Meal Type"
				allowClear
				value={["breakfast", "lunch", "dinner", "desserts"].includes(filters) ? filters : undefined}
				onChange={onFilterChange}
				options={[
					{ value: "breakfast", label: "Breakfast" },
					{ value: "lunch", label: "Lunch" },
					{ value: "dinner", label: "Dinner" },
					{ value: "desserts", label: "Dessert" },
				]}
			/>

			<Select
				placeholder="Preparation Time"
				allowClear
				value={["15-minutes-or-less", "30-minutes-or-less", "60-minutes-or-less"].includes(filters) ? filters : undefined}
				onChange={onFilterChange}
				options={[
					{ value: "15-minutes-or-less", label: "Under 15 minutes" },
					{ value: "30-minutes-or-less", label: "Under 30 minutes" },
					{ value: "60-minutes-or-less", label: "Under 60 minutes" },
				]}
			/>

			<Select
				placeholder="Dietary Preference"
				allowClear
				value={["vegetarian", "healthy", "low-carb", "low-sodium", "low-cholesterol", "low-calorie"].includes(filters) ? filters : undefined}
				onChange={onFilterChange}
				options={[
					{ value: "vegetarian", label: "Vegetarian" },
					{ value: "healthy", label: "Healthy" },
					{ value: "low-carb", label: "Low Carb" },
					{ value: "low-sodium", label: "Low Sodium" },
					{ value: "low-cholesterol", label: "Low Cholesterol" },
					{ value: "low-calorie", label: "Low Calorie" },
				]}
			/>
		</Space>
	);
}