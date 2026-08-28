# Примеры

#|
||
### Пример вычисления и вставки в markdown

```python
a = 10
b = 2

c = a ^ b
```

```markdown
# Calculating power

Result is ${c}
```

Запустить пример [здесь](https://labkeeper.io).
|
![Пример вычисления и вставки в markdown](./_images/example-markdown-insert.png)
||
||
### Пример с вычислением погрешности для сложной формулы

```python
a = 10 # 1
b = 2 # 0.1

c = a ^ b
```

Запустить пример [здесь](https://labkeeper.io).
|
![Пример вычисления погрешности](./_images/example-error.png)
||
||
### Примеры разнообразных механизмов отрисовки математики

```markdown
# Complex formulas with math $\int$

We can use inline $\frac{1}{2}$ formulas.

Also we can insert latex equations directly:
```

```
a(x, y)U_{xx} + 2b(x, y)U_{xy} + c(x, y)U_{yy} = f(x, y, U, U_x, U_y)
```

```
Or if we are lazy, we can just use simplified math renderer:
```

```
1 / 2 * (1/3) ^ (3/2)
```

Запустить пример [здесь](https://labkeeper.io).
|
![Примеры отрисовки математики](./_images/example-math-render.png)
||
|#
