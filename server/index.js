const express = require('express')
const app = express()

app.use(express.json());

const cors = require('cors');
app.use(cors({
 origin: ['http://localhost:5173', 'http://localhost:5174']
}));

const { default: mongoose } = require('mongoose');

mongoose.connect('mongodb://localhost:27017/expensetracker',{
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(()=>console.log("connected"))
.catch(err=> console.error(err));

const User = require('./models/user');

app.post('/context/user', async (req, res) => {
  const { email, password } = req.body;
  console.log('in')
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
// console.log(password,user.password)
    // Match passwords (assuming plain text for now)
    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect password" });
    }
    console.log(password,user.password)

    res.json(user);
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});



// DELETE /context/user/income/:email/:index
app.delete('/context/user/income/:email/:index', async (req, res) => {
  const { email, index } = req.params;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.income.length <= index) {
      return res.status(400).json({ message: "Invalid index" });
    }

    user.income.splice(index, 1); // Remove the income at given index
    await user.save();

    res.json({ message: "Income deleted successfully", income: user.income });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post('/context/signup', async (req, res) => {
  const { name, gender, occupation, email, password, mobile, goals, expenses, budget, income } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "User already exists" });

    const user = new User({
      name, gender, occupation, email, password, mobile,
      goals: goals || [],
      expenses: expenses || {},
      budget: budget || [],
      income: income || []
    });

    await user.save();
    res.status(201).json({ message: "User created successfully" ,user: {
      name, gender, occupation, email, mobile,
      goals: goals || [],
      expenses: expenses || {},
      budget: budget || [],
      income: income || []
    }});
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


app.post('/context/user/income/:email', async (req, res) => {
    const { email } = req.params;
    const newIncome = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) return res.status(404).json({ message: "User not found" });

        user.income.push(newIncome);
        await user.save();

        res.json({ income: user.income });
    } catch (err) {
        console.error("Error adding income:", err);
        res.status(500).json({ message: "Server error" });
    }
});

// app.post('/addexpense', async (req, res) => {
//     const { date, entry, email } = req.body;
//     console.log(date, entry, email)
//     try {
//         const user = await User.findOne({email});
//         if (!user) return res.status(404).send('User not found');

//         console.log('user.expenses ',user.expenses)
//         if (!user.expenses[date]) {
//           console.log('in')
//             user.expenses[date] = []
//         }
//         user.expenses[date].unshift(entry)

//         user.markModified('expenses');
//         await user.save();
//         console.log('Expense added',user.expenses)
//         res.status(200).json({ expenses: user.expenses });

//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error')
//     }
// })

app.post('/addexpense', async (req, res) => {
    const { date, entry, email } = req.body;
    console.log(date, entry, email)
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).send('User not found');

        console.log('user.expenses before', user.expenses)

        // Use Map methods
        const existing = user.expenses.get(date) || [];
        existing.unshift(entry);
        user.expenses.set(date, existing);

        user.markModified('expenses');
        await user.save();

        console.log('Expense added', user.expenses)
        res.status(200).json({ expenses: Object.fromEntries(user.expenses) });

    } catch (err) {
        console.error(err);
        res.status(500).send('Server error')
    }
})


app.post('/add-goal', async (req, res) => {
  const { email, goal } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send('User not found');

    user.goals.push(goal);
    await user.save();
    res.status(200).json({ message: 'Goal added', goals: user.goals });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
})

app.post('/update-goal', async (req, res) => {
  const { email, title, cost } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send('User not found');

    const goal = user.goals.find(g => g.title === title);
    if (!goal) return res.status(404).send('Goal not found');

    goal.saved = Math.min(goal.saved + cost, goal.goal);
    await user.save();

    res.status(200).json({ message: 'Goal updated', goals: user.goals });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.post('/delete-budget', async (req, res) => {
    const { email, index } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        if (index < 0 || index >= user.budget.length) {
            return res.status(400).json({ message: "Invalid index" });
        }

        user.budget.splice(index, 1);
        await user.save();
        console.log(user.budget)

        res.status(200).json({ message: "Budget deleted", budget: user.budget });
    } catch (err) {
        console.error("Error deleting budget:", err);
        res.status(500).json({ message: "Server error" });
    }
});

app.post('/addbudget', async (req,res)=>{
  const {newbudget,email} = req.body
  console.log('Received newbudget:', newbudget);

  try{
    const user = await User.findOne({email})
    if (!user) return res.status(404).send("User not found");
    console.log('b', [...user.budget]);


    user.budget.push(newbudget)
    await user.save()
    console.log('a', [...user.budget]);

    res.status(200).json({message: 'Budget added',budget: user.budget})
  }catch(err){
    console.error(err);
    res.status(500).send("server error")
  }
})

app.post('/editbudget', async (req, res) => {
    const { budgets, email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).send("User not found");

        user.budget = budgets;
        await user.save();
        res.status(200).json({ budgets: user.budget });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
})

app.listen(8080,()=>{
        console.log("server running on port 8080")
    }
)