<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Hall;
use Illuminate\Http\Request;

class HallController extends Controller
{
    public function index()
    {
        return response()->json(Hall::all());
    }

    public function show($id)
    {
        return response()->json(Hall::findOrFail($id));
    }

    public function store(Request $request)
    {
        $hall = Hall::create($request->all());
        return response()->json($hall, 201);
    }

    public function update(Request $request, $id)
    {
        $hall = Hall::findOrFail($id);
        $hall->update($request->all());
        return response()->json($hall);
    }

    public function destroy($id)
    {
        $hall = Hall::findOrFail($id);
        $hall->delete();
        return response()->json(['message' => 'Hall deleted']);
    }
}
