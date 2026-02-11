import rand_arr_elem from "../../helpers/rand_arr_elem";

const win_sets = [
			['c1', 'c2', 'c3'],
			['c4', 'c5', 'c6'],
			['c7', 'c8', 'c9'],

			['c1', 'c4', 'c7'],
			['c2', 'c5', 'c8'],
			['c3', 'c6', 'c9'],

			['c1', 'c5', 'c9'],
			['c3', 'c5', 'c7']
		]

function get_empty_cells(cell_vals) {
	let empty_cells_arr = []
	for (let i=1; i<=9; i++) 
		!cell_vals['c'+i] && empty_cells_arr.push('c'+i)
	return empty_cells_arr
}

function is_winner(cell_vals, player) {
	let win = false;
	for (let i=0; !win && i< win_sets.length; i++) {
		let set = win_sets[i]
		if (cell_vals[set[0]] === player && cell_vals[set[0]] && cell_vals[set[0]]==cell_vals[set[1]] && cell_vals[set[0]]==cell_vals[set[2]])
			return true
	}
	return false
}

function get_blocking_move(cell_vals) {
	for (const set of win_sets) {
		const values = set.map(value => cell_vals[value])
			if (values.filter(v => v === 'x').length === 2 && values.filter(v => v === 'o').length === 0) {
				const index = values.findIndex(element => element === undefined)
				return set[index]
			}
		}
	return null
}

// Recursive algorithm
function minimax(cell_vals, isMaximizing) {
    // base case
    if (is_winner(cell_vals, 'o')) return 1
    if(is_winner(cell_vals, 'x')) return -1
    if(get_empty_cells(cell_vals).length === 0) return 0

    if (isMaximizing) {
        let bestScore = -Infinity
        for (const move of get_empty_cells(cell_vals)) {
            cell_vals[move] = 'o'
            const score = minimax(cell_vals, false)
            cell_vals[move] = undefined
            bestScore = Math.max(score, bestScore)
        }
        return bestScore
    } else {
        let bestScore = Infinity
        for (const move of get_empty_cells(cell_vals)) {
            cell_vals[move] = 'x'
            const score = minimax(cell_vals, true)
            cell_vals[move] = undefined
            bestScore = Math.min(score, bestScore)
        }
        return bestScore
    }
}

export function get_random_move(cell_vals) {
	return rand_arr_elem(get_empty_cells(cell_vals))
}

export function get_medium_move(cell_vals) {
	const blocking_move = get_blocking_move(cell_vals)
	if (blocking_move !== null)
		return blocking_move
	return get_random_move(cell_vals)
}

export function get_best_move(cell_vals) {
	let bestScore = -Infinity
	let move = null
	for (const idx of get_empty_cells(cell_vals)) {
		cell_vals[idx] = 'o'
		const score = minimax(cell_vals, false)
		cell_vals[idx] = undefined
		if(score > bestScore) {
			bestScore = score
			move = idx
		}
	}
		return move
}