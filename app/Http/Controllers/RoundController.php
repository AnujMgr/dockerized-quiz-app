<?php

namespace App\Http\Controllers;

use App\DataTables\RoundsDataTable;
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
        return view('backend.rounds.create');
    }

    public function edit(Round $round)
    {
        return view('backend.rounds.edit', ['round' => $round]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'type' => 'required|string|in:rapid_fire,multiple_choice',
        ]);

        Round::create($request->all());

        return redirect()->route('admin.rounds')
            ->with('success', 'Round created successfully.');
    }

    public function update(Request $request, Round $round)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'type' => 'required|string|in:rapid_fire,multiple_choice',
        ]);
        $data = $request->all();
        $round->update($data);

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
