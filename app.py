from flask import Flask, render_template, url_for, request, redirect, flash, session
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy.exc import IntegrityError

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///user.db'
db = SQLAlchemy(app)
app.secret_key = 'Secret_key'

class User(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    DateBirthDay = db.Column(db.String(50) ,nullable = False)
    LastName = db.Column(db.String(50), nullable = False)
    username = db.Column(db.String(50), nullable = False, unique = True)
    password = db.Column(db.String(128), nullable = False)
    email = db.Column(db.String(128), nullable = True, unique = True)

@app.route("/", methods = ['POST', 'GET'])
def registration():
    if request.method == 'POST':
        DateBirthDay = request.form['DateBirthDay']
        LastName = request.form['LastName']
        password = request.form['password']
        username = request.form['username']

        if len(password) < 8:
            flash("Пароль должен быть не меньше 8 символов!")
            return render_template('registration.html', LastName=LastName,
             DateBirthDay=DateBirthDay, username=username)
        
        if not all([DateBirthDay, LastName, password, username]):
            flash("Заполните все поля!")
            return render_template('registration.html', LastName=LastName,
             DateBirthDay=DateBirthDay, username=username)

        hashed_password = generate_password_hash(password)
        user = User(DateBirthDay = DateBirthDay, LastName = LastName,
                     password = hashed_password, username = username)

        try:
            db.session.commit()
            session['user_id'] = user.id
            return redirect('/enter_email')
        except IntegrityError:
            db.session.rollback()
            flash("Такой аккаунт существует. Попробуй другой!")
            return render_template('registration.html',
             username=username, LastName=LastName, DateBirthDay=DateBirthDay)
    else:
        return render_template('registration.html')


@app.route("/login", methods = ['POST', 'GET'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']

        user = User.query.filter_by(username = username).first()
        if user and check_password_hash(user.password, password):
            session['user_id'] = user.id

            return redirect(url_for('home'))
        else:
            flash("Не верный логин или пароль")
            return render_template('login.html',username=username)
            
    return render_template('login.html')


@app.route('/home', methods = ['POST', 'GET'])
def home():
    if 'user_id' not in session:
        flash('Сначала создай аккаунт!')
        return redirect(url_for('registration'))
    
    user = User.query.get(session['user_id'])
    return render_template('home.html', user = user)


@app.route('/enter_email', methods = ['POST', 'GET'])
def enter_email():
    if request.method == 'POST':
        email_input = request.form['email'].strip()

        if not email_input.strip():
            flash('Введите Email')
            return redirect(url_for('enter_email'))
        
        if User.query.filter_by(email = email_input).first():
            flash('Этот Email уже занят!')
            return redirect(url_for('home'))
        
        user = User.query.get(session['user_id'])
        user.email = email_input

        try:
            db.session.add(user)
            db.session.commit()
            flash('Успех!')
            return render_template('code_enter.html')
        except IntegrityError:
            db.session.rollback()
            flash('Этот Email  уже занят!')
            return redirect(url_for('home'))
    
    return render_template('enter_email.html')


@app.route('/logout')
def logout():
    session.clear()
    return redirect('/')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)