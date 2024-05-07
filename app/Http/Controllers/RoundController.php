<?php

namespace App\Http\Controllers;

use App\DataTables\RoundsDataTable;
use App\Models\Quiz;
use App\Models\Round;
use Illuminate\Http\Request;

class RoundController extends Controller
{
    public function index(RoundsDataTable $dataTable)
    {
        return $dataTable->render('backend.rounds.index');
    }

    public function create()
    {
        $quizes = Quiz::all();
        return view('backend.rounds.create', ['quizes' => $quizes]);
    }

    public function edit(Round $round)
    {
        $quizes = Quiz::all();
        return view('backend.rounds.edit', ['round' => $round->load('quizzes'), 'quizes' => $quizes]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'type' => 'required|string|in:rapid_fire,multiple_choice',
            'quizzes' => 'required|array', // Change to accept an array of quiz IDs
            'quizzes.*' => 'exists:quizzes,id', // Ensure each ID in the array exists in quizzes table
        ]);

        $round = Round::create($request->all());

        $round->quizzes()->attach($request->quizzes);

        return redirect()->route('admin.rounds')
            ->with('success', 'Round created successfully.');
    }

    public function update(Request $request, Round $round)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'type' => 'required|string|in:rapid_fire,multiple_choice',
            'quizzes' => 'required|array', // Change to accept an array of quiz IDs
            'quizzes.*' => 'exists:quizzes,id', // Ensure each ID in the array exists in quizzes table
        ]);
        $data = $request->all();
        $round->update($data);

        $round->quizzes()->sync($request->quizzes);

        return redirect()->route('admin.rounds')
            ->with('success', 'Round updated successfully.');
    }

    public function destroy(Round $round)
    {
        $round->delete();

        return redirect()->route('admin.rounds')
            ->with('success', 'Round deleted successfully.');
    }
}
